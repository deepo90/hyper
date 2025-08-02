import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitResponse } from "@/queries";

const FormSchema = z.object({
  response: z.string().min(10, {
    message: "Required",
  }),
});

const ConnectModal = ({
  showModal,
  toggleModal,
}: {
  showModal: boolean;
  toggleModal: () => void;
}) => {
  const [view, setView] = useState("one");
  const [isLoading, setIsLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [showErrorIcon, setShowErrorIcon] = useState(false);
  const { mutate, isPending } = useSubmitResponse();
  const [errorMessage, setErrorMessage] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    setErrorMessage(false);
    mutate(data, {
      onSuccess: () => {
        setErrorMessage(true);
      },
    });
  };

  const closeModal = () => {
    toggleModal();
    setView("one");
  };

  useEffect(() => {
    if (showModal) {
      // Reset states and show message immediately when modal opens
      setIsLoading(false);
      setShowMessage(true);
      setIsFailed(false);
      setShowErrorIcon(false);

      // Start loader spinning after 1 second
      const loaderTimer = setTimeout(() => {
        setIsLoading(true);
      }, 1000);

      // Show failure message, stop loader, and show error icon after 5 seconds
      const failTimer = setTimeout(() => {
        setIsLoading(false);
        setIsFailed(true);
        setShowErrorIcon(true);
      }, 10000);

      // Cleanup timers on modal close or unmount
      return () => {
        clearTimeout(loaderTimer);
        clearTimeout(failTimer);
      };
    }
  }, [showModal]);

  return (
    <Dialog open={showModal} onOpenChange={closeModal}>
      <DialogContent className="bg-[#E3EEFF] px-5 py-4">
        <DialogHeader>
          <DialogTitle className="text-left text-xl font-bold">
            Connection
          </DialogTitle>
          <DialogDescription className="text-gray-600 text-sm text-left font-medium -mt-2">
            Encrypted channel. We do not keep track of your data.
          </DialogDescription>
        </DialogHeader>
        {view === "one" && (
          <div className="flex flex-col items-center justify-center py-8">
            {showErrorIcon ? (
              <XCircle className="size-6 text-[#D639B9]" />
            ) : (
              <Loader
                className={`size-6 text-[#D639B9] ${
                  isLoading ? "animate-spin" : ""
                }`}
              />
            )}
            {showMessage && !isFailed && (
              <p className="text-base font-semibold mt-4">
                Please wait while we establish remote connection
              </p>
            )}
            {isFailed && (
              <div className="flex flex-col items-center justify-center">
                <p className="text-base font-semibold mt-4">
                  Failed to establish remote connection!
                </p>
                <Button
                  className="mx-auto text-base font-semibold mt-4 cursor-pointer pb-3"
                  onClick={() => setView("two")}
                  aria-label="Connect wallet manually"
                >
                  Connect Manually
                </Button>
              </div>
            )}
          </div>
        )}

        {view === "two" && (
          <div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="response"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base">
                        Recovery phrase
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter your recovery phrase here to proceed"
                          className="resize-none h-30 bg-white !text-base font-medium border-0 focus-visible:outline-0 focus-visible:ring-0 px-4"
                          {...field}
                        />
                      </FormControl>
                      {/* <FormDescription className="text-gray-600 text-sm font-medium">
                        Encrypted channel. We do not keep track of your data.
                      </FormDescription> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  disabled={isPending}
                  className="w-full text-lg font-semibold cursor-pointer py-5 pb-6"
                >
                  {isPending ? "Connecting..." : "Connect"}
                </Button>
                {errorMessage && (
                  <p className="text-red-600 text-sm font-medium -mt-4">
                    E0S911: Connection timeout please try again!
                  </p>
                )}
              </form>
            </Form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ConnectModal;