import { Badge, Button, FileUpload } from "@rinci-labs/ui";
import { FileSpreadsheet, ImagePlus, X } from "lucide-react";
import { useState } from "react";
import { ComponentDoc } from "../../component-doc";

function FileUploadDemo() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FileUpload
        allowsMultiple
        onFilesChange={setFiles}
        description="PNG, JPG or PDF up to 10MB"
      />

      {files.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {files.map((file) => (
            <li
              key={file.name}
              className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-sm"
            >
              <span className="truncate">{file.name}</span>
              <Badge variant="secondary">
                {Math.max(Math.round(file.size / 1024), 1)} KB
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const MAX_CV_BYTES = 2 * 1024 * 1024;

function SizeLimitDemo() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <FileUpload
        acceptedFileTypes={[".pdf"]}
        label="Drop your CV"
        description="PDF up to 2 MB"
        onFilesChange={([next]) => {
          if (!next) return;
          if (next.size > MAX_CV_BYTES) {
            setFile(null);
            setError(`${next.name} is larger than 2 MB.`);
            return;
          }
          setError(null);
          setFile(next);
        }}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
      {file && (
        <p className="text-xs text-muted-foreground">Attached {file.name}</p>
      )}
    </div>
  );
}

function RemovableListDemo() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FileUpload
        allowsMultiple
        size="sm"
        label="Attach receipts"
        description="Add more at any time"
        onFilesChange={(added) =>
          setFiles((current) => [
            ...current,
            ...added.filter(
              (file) => !current.some((item) => item.name === file.name),
            ),
          ])
        }
      />

      {files.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {files.map((file) => (
            <li
              key={file.name}
              className="flex items-center justify-between gap-3 rounded-md border border-border py-1 pl-3 pr-1 text-sm"
            >
              <span className="truncate">{file.name}</span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove ${file.name}`}
                onPress={() =>
                  setFiles((current) =>
                    current.filter((item) => item.name !== file.name),
                  )
                }
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function FileUploadPage() {
  return (
    <ComponentDoc
      name="File Upload"
      description="Drop zone with a keyboard-accessible file picker."
      examples={[
        {
          title: "Default",
          description: "Drag files in, or use the browse button.",
          preview: <FileUploadDemo />,
          code: `const [files, setFiles] = useState<File[]>([]);

<FileUpload
  allowsMultiple
  onFilesChange={setFiles}
  description="PNG, JPG or PDF up to 10MB"
/>`,
          centered: false,
        },
        {
          title: "Restricted and compact",
          description: "Limit accepted types and change the copy and icon.",
          preview: (
            <FileUpload
              className="max-w-md"
              size="sm"
              icon={<ImagePlus />}
              label="Drop an image"
              buttonLabel="Choose image"
              acceptedFileTypes={["image/png", "image/jpeg"]}
            />
          ),
          code: `<FileUpload
  size="sm"
  icon={<ImagePlus />}
  label="Drop an image"
  buttonLabel="Choose image"
  acceptedFileTypes={["image/png", "image/jpeg"]}
/>`,
        },
        {
          title: "Large",
          description: 'size="lg" for a dedicated import step.',
          preview: (
            <FileUpload
              className="max-w-md"
              size="lg"
              icon={<FileSpreadsheet />}
              label="Drop a CSV to import contacts"
              description="The first row must contain column headers"
              buttonLabel="Choose CSV"
              acceptedFileTypes={[".csv"]}
            />
          ),
          code: `<FileUpload
  size="lg"
  icon={<FileSpreadsheet />}
  label="Drop a CSV to import contacts"
  description="The first row must contain column headers"
  buttonLabel="Choose CSV"
  acceptedFileTypes={[".csv"]}
/>`,
        },
        {
          title: "Size limit",
          description: "Validate in onFilesChange and show the error below.",
          preview: <SizeLimitDemo />,
          code: `const MAX_CV_BYTES = 2 * 1024 * 1024;

const [file, setFile] = useState<File | null>(null);
const [error, setError] = useState<string | null>(null);

<FileUpload
  acceptedFileTypes={[".pdf"]}
  label="Drop your CV"
  description="PDF up to 2 MB"
  onFilesChange={([next]) => {
    if (!next) return;
    if (next.size > MAX_CV_BYTES) {
      setFile(null);
      setError(\`\${next.name} is larger than 2 MB.\`);
      return;
    }
    setError(null);
    setFile(next);
  }}
/>
{error && <p className="text-xs text-destructive">{error}</p>}
{file && (
  <p className="text-xs text-muted-foreground">Attached {file.name}</p>
)}`,
          centered: false,
        },
        {
          title: "Removable list",
          description: "Keep files across drops and remove them one by one.",
          preview: <RemovableListDemo />,
          code: `const [files, setFiles] = useState<File[]>([]);

<FileUpload
  allowsMultiple
  size="sm"
  label="Attach receipts"
  description="Add more at any time"
  onFilesChange={(added) =>
    setFiles((current) => [
      ...current,
      ...added.filter(
        (file) => !current.some((item) => item.name === file.name),
      ),
    ])
  }
/>

<ul className="flex flex-col gap-1.5">
  {files.map((file) => (
    <li
      key={file.name}
      className="flex items-center justify-between gap-3 rounded-md border border-border py-1 pl-3 pr-1 text-sm"
    >
      <span className="truncate">{file.name}</span>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={\`Remove \${file.name}\`}
        onPress={() =>
          setFiles((current) =>
            current.filter((item) => item.name !== file.name),
          )
        }
      >
        <X />
      </Button>
    </li>
  ))}
</ul>`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "onFilesChange",
          type: "(files: File[]) => void",
          description:
            "Called with the accepted files from a drop or the picker.",
        },
        {
          name: "allowsMultiple",
          type: "boolean",
          default: "false",
          description:
            "Accept several files. When false, only the first is reported.",
        },
        {
          name: "acceptedFileTypes",
          type: "string[]",
          description: 'MIME types or extensions, e.g. ["image/png", ".pdf"].',
        },
        {
          name: "label",
          type: "React.ReactNode",
          default: '"Drop files here"',
          description: "Primary line of copy.",
        },
        {
          name: "description",
          type: "React.ReactNode",
          description: "Secondary line, size or format limits.",
        },
        {
          name: "icon",
          type: "React.ReactNode",
          description: "Replaces the default upload icon.",
        },
        {
          name: "buttonLabel",
          type: "string",
          default: '"Browse files"',
          description: "Label for the inline picker button.",
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Drop zone padding and text scale.",
        },
      ]}
    />
  );
}
