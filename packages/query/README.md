# @rinci-labs/query

TanStack Query factories for [Rinci UI](https://github.com/rinci-labs/base): typed queries, mutations with invalidation, and server actions.

```ts
import { createMutation, createQuery } from "@rinci-labs/query";

export const userQuery = createQuery({
  queryKey: (id: string) => ["users", id],
  queryFn: (id) => fetchUser(id),
});

export const useUpdateUser = createMutation({
  mutationFn: updateUser,
  invalidates: [["users"]],
});
```

## Install

```sh
bun add @rinci-labs/query
```

Docs: https://ui.rin.ci

## License

MIT
