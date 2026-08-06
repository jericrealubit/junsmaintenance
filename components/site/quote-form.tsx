"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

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
import { siteConfig } from "@/lib/constants";
import { quoteFormSchema, type QuoteFormValues } from "@/lib/schemas/quote";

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
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues,
  });

  function onSubmit(values: QuoteFormValues) {
    const serviceName =
      services.find((s) => s.slug === values.service)?.name ?? values.service;
    const subject = `Quote Request — ${serviceName} (${values.suburb})`;
    const body = [
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email}`,
      `Suburb: ${values.suburb}`,
      `Service: ${serviceName}`,
      "",
      "Message:",
      values.message,
    ].join("\n");

    const link = document.createElement("a");
    link.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    link.click();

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
          <Button type="submit" size="lg">
            Send Quote Request
          </Button>
          {submitted && (
            <p className="mt-2 text-sm text-green-700">
              Thanks — we&apos;ve opened your email app with your request
              ready to go. Just hit send from there.
            </p>
          )}
        </div>
      </FieldGroup>
    </form>
  );
}
