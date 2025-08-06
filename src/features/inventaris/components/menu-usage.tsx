"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { menuUsageSchema } from "../schema/inventaris";
import * as z from "zod";
import {
  useCreateProductionMenu,
  useGetAllMenu,
} from "../hooks/use-inventaris";

export function MenuUsageForm() {
  const { mutate: createMenu, isPending } = useCreateProductionMenu();

  const { data } = useGetAllMenu();

  const form = useForm<z.infer<typeof menuUsageSchema>>({
    resolver: zodResolver(menuUsageSchema),
    defaultValues: {
      menuId: "",
      quantity: "",
      notes: "",
    },
  });

  function onSubmit(values: z.infer<typeof menuUsageSchema>) {
    createMenu(values);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <FormField
            control={form.control}
            name="menuId"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Pilih Menu</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl className="flex-1">
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Menu" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {data?.map((category: any) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jumlah</FormLabel>
                <FormControl>
                  <Input placeholder="10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pesan</FormLabel>
                <FormControl>
                  <Input placeholder="Type" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end">
          <Button
            className="w-full bg-[#4CAF50]"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "Memproses..." : "Tambah Batch"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
