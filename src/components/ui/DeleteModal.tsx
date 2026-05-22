import React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Button from "../Button"

export default function DeleteModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  isLoading = false 
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="border-0 sm:max-w-[425px] bg-white" showCloseButton={false}>
        <DialogHeader className="gap-4">
          <DialogTitle className="text-24 font-bold text-black text-center">
            Delete This Record?
          </DialogTitle>
          <DialogDescription className="text-14 text-gray-600 text-center">
            Are you sure you want to delete this item? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex gap-3 flex-row justify-center!">
          <Button
            variant="outlineDark"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
