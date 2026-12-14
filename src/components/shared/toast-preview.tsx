"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ToastPreview() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        onClick={() =>
          toast.success("Enquiry submitted successfully")
        }
      >
        Success
      </Button>

      <Button
        variant="destructive"
        onClick={() =>
          toast.error("Something went wrong")
        }
      >
        Error
      </Button>

      <Button
        variant="outline"
        onClick={() =>
          toast.info("Your enquiry is being processed")
        }
      >
        Information
      </Button>

      <Button
        variant="secondary"
        onClick={() =>
          toast.warning("Please complete all required fields")
        }
      >
        Warning
      </Button>
    </div>
  );
}