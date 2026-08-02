"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/content/services";

const quoteFormSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(8, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  suburb: z.string().min(2, "Please enter your suburb."),
  service: z.string().min(1, "Please select a service."),
  message: z.string().min(10, "Please add a few details about the job."),
});

type QuoteFormValues = z.infer<typeof quoteFormSchema>;

const defaultValues: QuoteFormValues = {
  name: "",
  phone: "",
  email: "",
  suburb: "",
  service: "",
  message: "",
};

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues,
  });

  function onSubmit(values: QuoteFormValues) {
    // No email backend yet — see PLAN.md > Blocking Items. Logging for now.
    console.log("Quote request submitted:", values);
    setSubmitted(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input
              id="name"
              placeholder="Your name"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            <FieldError>{errors.name?.message}</FieldError>
          </Field>
          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor="phone">Phone</FieldLabel>
            <Input
              id="phone"
              placeholder="04xx xxx xxx"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
            <FieldError>{errors.phone?.message}</FieldError>
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            <FieldError>{errors.email?.message}</FieldError>
          </Field>
          <Field data-invalid={!!errors.suburb}>
            <FieldLabel htmlFor="suburb">Suburb</FieldLabel>
            <Input
              id="suburb"
              placeholder="Your suburb"
              aria-invalid={!!errors.suburb}
              {...register("suburb")}
            />
            <FieldError>{errors.suburb?.message}</FieldError>
          </Field>
        </div>

        <Field data-invalid={!!errors.service}>
          <FieldLabel htmlFor="service">Service</FieldLabel>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="service"
                  className="w-full"
                  aria-invalid={!!errors.service}
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.slug} value={service.slug}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError>{errors.service?.message}</FieldError>
        </Field>

        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="message">Message</FieldLabel>
          <Textarea
            id="message"
            placeholder="Tell us about the job..."
            rows={5}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          <FieldError>{errors.message?.message}</FieldError>
        </Field>

        <div>
          <Button type="submit" size="lg" disabled={isSubmitting}>
            Send Quote Request
          </Button>
          {submitted && (
            <p className="mt-2 text-sm text-brand-green">
              Thanks — your request was logged to the browser console. Email
              delivery isn&apos;t wired up yet (see PLAN.md &gt; Blocking
              Items).
            </p>
          )}
        </div>
      </FieldGroup>
    </form>
  );
}
