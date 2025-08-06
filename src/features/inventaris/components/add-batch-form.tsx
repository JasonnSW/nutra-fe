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
import { inventarisSchema } from "../schema/inventaris";
import * as z from "zod";
import { useCreateBatch } from "../hooks/use-inventaris";
export function AddBatchForm() {
  const { mutate: createBatch, isPending } = useCreateBatch();

  const form = useForm<z.infer<typeof inventarisSchema>>({
    resolver: zodResolver(inventarisSchema),
    defaultValues: {
      ingredientName: "",
      weight: "",
      category: "",
      storageLocation: "",
      source: "",
      unit: "",
      price: "",
    },
  });

  function onSubmit(values: z.infer<typeof inventarisSchema>) {
    createBatch(values);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="ingredientName"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Nama Bahan</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl className="flex-1">
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih bahan" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Bayam">Bayam</SelectItem>
                    <SelectItem value="Tomat">Tomat</SelectItem>
                    <SelectItem value="Wortel">Wortel</SelectItem>
                    <SelectItem value="Ayam">Ayam</SelectItem>
                    <SelectItem value="Telur">Telur</SelectItem>
                    <SelectItem value="Jeruk">Jeruk</SelectItem>
                    <SelectItem value="Beras">Beras</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kategori</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="sayuran">Sayuran</SelectItem>
                    <SelectItem value="buah">Buah</SelectItem>
                    <SelectItem value="protein">Protein</SelectItem>
                    <SelectItem value="bahan-pokok">Bahan Pokok</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="weight"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Berat</FormLabel>
                <FormControl>
                  <Input placeholder="10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Satuan</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih satuan" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="kg">Kilogram (kg)</SelectItem>
                    <SelectItem value="g">Gram (g)</SelectItem>
                    <SelectItem value="butir">Butir</SelectItem>
                    <SelectItem value="ikat">Ikat</SelectItem>
                    <SelectItem value="buah">Buah</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Harga</FormLabel>
                <FormControl>
                  <Input placeholder="10000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="storageLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Lokasi Penyimpanan</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih lokasi" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="kulkas">Kulkas</SelectItem>
                    <SelectItem value="kulkas 2">Kulkas 2</SelectItem>
                    <SelectItem value="freezer">Freezer</SelectItem>
                    <SelectItem value="gudang">Gudang Kering</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="source"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tempat</FormLabel>
                <FormControl>
                  <Input placeholder="Pasar Tradisional" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-center w-full flex-1">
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
