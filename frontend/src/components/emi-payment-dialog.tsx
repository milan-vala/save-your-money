import { Dialog, Flex, Text } from "@radix-ui/themes";
import { Button } from "@src/ui/button";
import { formatCurrency, formatDate } from "@src/utils/loan-formatters";

type EmiPaymentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  installmentNumber: number;
  dueDate: string;
  emiAmount: number;
  taxAmount: number;
  loading?: boolean;
  requireAnswer?: boolean;
  onConfirm: (paid: boolean) => void;
};

export function EmiPaymentDialog({
  open,
  onOpenChange,
  installmentNumber,
  dueDate,
  emiAmount,
  taxAmount,
  loading = false,
  requireAnswer = false,
  onConfirm,
}: EmiPaymentDialogProps) {
  const totalPay = emiAmount + taxAmount;
  const dueLabel = dueDate ? formatDate(dueDate) : "this month";

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && requireAnswer) return;
    onOpenChange(nextOpen);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Content maxWidth="420px">
        <Dialog.Title>Did you pay your EMI?</Dialog.Title>
        <Dialog.Description size="2" color="gray" mb="4">
          Installment #{installmentNumber} · Due {dueLabel}
        </Dialog.Description>

        <div className="rounded-lg border border-[--gray-6]/60 bg-[--gray-3]/40 px-4 py-3 text-sm">
          <Flex direction="column" gap="2">
            <Flex justify="between">
              <Text size="2" color="gray">
                Base EMI (MRA)
              </Text>
              <Text size="2" weight="medium">
                {formatCurrency(emiAmount)}
              </Text>
            </Flex>
            <Flex justify="between">
              <Text size="2" color="gray">
                Taxes
              </Text>
              <Text size="2" weight="medium">
                {formatCurrency(taxAmount)}
              </Text>
            </Flex>
            <Flex
              justify="between"
              className="border-t border-[--gray-6]/50 pt-2"
            >
              <Text size="2" weight="medium">
                Total you pay
              </Text>
              <Text size="2" weight="bold">
                {formatCurrency(totalPay)}
              </Text>
            </Flex>
          </Flex>
        </div>

        <Flex gap="3" mt="5" justify="end">
          {!requireAnswer ? (
            <Dialog.Close>
              <Button variant="soft" color="gray" disabled={loading}>
                Cancel
              </Button>
            </Dialog.Close>
          ) : null}
          <Button
            variant="soft"
            color="gray"
            disabled={loading}
            onClick={() => onConfirm(false)}
          >
            No, Not Yet
          </Button>
          <Button
            color="green"
            disabled={loading}
            onClick={() => onConfirm(true)}
          >
            Yes, Paid
          </Button>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}
