import { useMutation } from "@tanstack/react-query";

export function useSubmitResponse() {
  return useMutation({
    mutationFn: async (data: {response: string}) => {
      const response = await fetch("/api/form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      return result;
    },
  });
}