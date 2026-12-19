import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const BookingInput = z.object({
  name: z.string().trim().min(2).max(40),
  phone: z.string().trim().regex(/^[0-9+\-\s()]{8,15}$/),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guests: z.number().int().min(1).max(8),
  note: z.string().trim().max(300).optional(),
});

// 訪客可直接送出訂位（無需登入），寫入後由店家於後台查看
export const createBooking = createServerFn({ method: "POST" })
  .validator(BookingInput)
  .handler(({ data, context }) =>
    context.getBase44().entities.Booking.create({
      ...data,
      note: data.note || "",
      status: "pending",
    })
  );