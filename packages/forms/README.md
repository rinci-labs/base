# @rinci-labs/forms

Typed forms for [Rinci UI](https://github.com/rinci-labs/base), built on TanStack Form and Zod.

```tsx
import { Form, TextField, useBasedForm, z } from "@rinci-labs/forms";

const schema = z.object({ email: z.string().email() });

function SignUp() {
  const form = useBasedForm({
    schema,
    defaultValues: { email: "" },
    onSubmit: async (values) => save(values),
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit}>
        <TextField name="email" label="Email" required />
      </form>
    </Form>
  );
}
```

## Install

```sh
bun add @rinci-labs/forms
```

Docs: https://ui.rin.ci

## License

MIT
