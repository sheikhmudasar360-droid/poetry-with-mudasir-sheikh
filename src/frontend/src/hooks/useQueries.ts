import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PoemInput } from "../backend";
import { useActor } from "./useActor";

export function useAllPoems() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["poems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPoems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePoemsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["poems", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPoemsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useSearchPoems(keyword: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["poems", "search", keyword],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchPoems(keyword);
    },
    enabled: !!actor && !isFetching && keyword.length > 1,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPoem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: PoemInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addPoem(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["poems"] });
    },
  });
}

export function useUpdatePoem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: bigint; input: PoemInput }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updatePoem(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["poems"] });
    },
  });
}

export function useDeletePoem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deletePoem(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["poems"] });
    },
  });
}
