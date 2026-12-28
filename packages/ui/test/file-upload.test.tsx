import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FileUpload } from "../src/components/file-upload";

const pdf = () => new File(["%PDF"], "cv.pdf", { type: "application/pdf" });
const png = () => new File(["png"], "photo.png", { type: "image/png" });

const fileInput = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>('input[type="file"]')!;

/** Pastes files onto the drop zone, which React Aria routes through onDrop. */
async function pasteFiles(
  user: ReturnType<typeof userEvent.setup>,
  files: File[],
) {
  const data = new DataTransfer();
  for (const file of files) data.items.add(file);
  await user.click(screen.getByRole("button", { name: /DropZone/ }));
  await user.paste(data);
}

describe("FileUpload", () => {
  test("renders label, description and a labelled drop target", () => {
    render(
      <FileUpload
        label="Drop your CV"
        description="PDF up to 2 MB"
        buttonLabel="Choose file"
      />,
    );
    expect(screen.getByText("PDF up to 2 MB")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Choose file" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Drop your CV/ })).toBeTruthy();
  });

  test("files chosen in the picker are reported, honouring accept and multiple", async () => {
    const onFilesChange = mock((_f: File[]) => {});
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <FileUpload
        allowsMultiple
        acceptedFileTypes={[".pdf"]}
        onFilesChange={onFilesChange}
      />,
    );
    const input = fileInput(container);
    expect(input.accept).toBe(".pdf");
    expect(input.multiple).toBe(true);

    await user.upload(input, [pdf(), png()]);
    expect(onFilesChange.mock.calls.at(-1)?.[0].map((f) => f.name)).toEqual([
      "cv.pdf",
    ]);
  });

  test("the picker path drops files that acceptedFileTypes excludes", () => {
    const onFilesChange = mock((_f: File[]) => {});
    const { container, rerender } = render(
      <FileUpload acceptedFileTypes={[".pdf"]} onFilesChange={onFilesChange} />,
    );
    // user.upload filters by `accept`; a real picker can be set to all files.
    fireEvent.change(fileInput(container), { target: { files: [png()] } });
    expect(onFilesChange).not.toHaveBeenCalled();

    rerender(
      <FileUpload acceptedFileTypes={["*/*"]} onFilesChange={onFilesChange} />,
    );
    fireEvent.change(fileInput(container), { target: { files: [png()] } });
    expect(onFilesChange).toHaveBeenCalledTimes(1);
  });

  test("keyboard focus on the drop zone shows a ring", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(<FileUpload />);
    await user.tab();
    const zone = container.querySelector("[data-rac][data-focus-visible]");
    // Focus is on a hidden button inside, so `focus-visible:` never matches.
    expect(zone?.classList.contains("data-[focus-visible]:ring-2")).toBe(true);
  });

  test("dropped or pasted files are filtered by acceptedFileTypes", async () => {
    const onFilesChange = mock((_f: File[]) => {});
    const user = userEvent.setup({ delay: null });
    render(
      <FileUpload
        allowsMultiple
        acceptedFileTypes={["image/*"]}
        onFilesChange={onFilesChange}
      />,
    );

    await pasteFiles(user, [pdf(), png()]);
    expect(onFilesChange).toHaveBeenCalledTimes(1);
    expect(onFilesChange.mock.calls[0]?.[0].map((f) => f.name)).toEqual([
      "photo.png",
    ]);

    // Nothing acceptable: no call at all.
    await pasteFiles(user, [pdf()]);
    expect(onFilesChange).toHaveBeenCalledTimes(1);
  });

  test("a single-file zone keeps only the first dropped file", async () => {
    const onFilesChange = mock((_f: File[]) => {});
    const user = userEvent.setup({ delay: null });
    render(<FileUpload onFilesChange={onFilesChange} />);

    await pasteFiles(user, [pdf(), png()]);
    expect(onFilesChange.mock.calls[0]?.[0].map((f) => f.name)).toEqual([
      "cv.pdf",
    ]);
  });

  test("disabled disables the browse button too", async () => {
    const user = userEvent.setup({ delay: null });
    const { container } = render(
      <>
        <button type="button">Before</button>
        <FileUpload isDisabled />
      </>,
    );
    expect(container.querySelector("[data-disabled]")).toBeTruthy();
    const browse = screen.getByRole("button", { name: "Browse files" });
    expect((browse as HTMLButtonElement).disabled).toBe(true);

    await user.click(screen.getByRole("button", { name: "Before" }));
    await user.tab();
    expect(document.activeElement).not.toBe(browse);
  });

  test.skip("dragging files over the zone", () => {
    // happy-dom has no real drag-and-drop; the drop path is covered via paste.
  });
});
