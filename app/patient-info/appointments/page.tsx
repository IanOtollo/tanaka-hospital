"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, Stethoscope } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "@/components/layout/PageHeader";

const formSchema = z.object({
  fullName: z.string().min(3, "Full name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  date: z.string().min(1, "Preferred date is required"),
  time: z.string().min(1, "Preferred time is required"),
  department: z.string().min(1, "Please select a department"),
  reason: z.string().min(10, "Please provide a brief reason for your visit"),
  insurance: z.string().optional()
});

type FormData = z.infer<typeof formSchema>;

export default function AppointmentPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormData) => {
    // In a real app, this would send an email via Resend/Nodemailer
    console.log("Form data:", data);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitted(true);
  };

  return (
    <div className="pt-24 min-h-screen bg-secondary/30">
      <PageHeader
        label="Scheduling"
        title="Book an Appointment"
        subtitle="Fill out the form below and our team will contact you to confirm your visit."
        image="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="max-w-4xl mx-auto px-4 md:px-8 py-20">
        <div className="bg-white p-8 md:p-12 shadow-2xl shadow-primary/5 border border-gray-100 rounded-sm relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-near-black/40 flex items-center gap-2">
                      <User className="w-4 h-4" /> Full Name
                    </label>
                    <input
                      {...register("fullName")}
                      className={`w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all ${errors.fullName ? "ring-2 ring-red-500" : ""}`}
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.fullName.message}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-near-black/40 flex items-center gap-2">
                      <Phone className="w-4 h-4" /> Phone Number
                    </label>
                    <input
                      {...register("phone")}
                      className={`w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all ${errors.phone ? "ring-2 ring-red-500" : ""}`}
                      placeholder="e.g. 0712 345 678"
                    />
                    {errors.phone && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.phone.message}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-near-black/40 flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Email Address
                    </label>
                    <input
                      {...register("email")}
                      className={`w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all ${errors.email ? "ring-2 ring-red-500" : ""}`}
                      placeholder="yourname@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.email.message}</p>}
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-near-black/40 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Preferred Date
                    </label>
                    <input
                      type="date"
                      {...register("date")}
                      className={`w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all ${errors.date ? "ring-2 ring-red-500" : ""}`}
                    />
                    {errors.date && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.date.message}</p>}
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-near-black/40 flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Preferred Time
                    </label>
                    <select
                      {...register("time")}
                      className={`w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all ${errors.time ? "ring-2 ring-red-500" : ""}`}
                    >
                      <option value="">Select Time Slot</option>
                      <option value="morning">Morning (8 AM - 12 PM)</option>
                      <option value="afternoon">Afternoon (1 PM - 5 PM)</option>
                      <option value="evening">Evening (6 PM - 9 PM)</option>
                    </select>
                    {errors.time && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.time.message}</p>}
                  </div>

                  {/* Department */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-near-black/40 flex items-center gap-2">
                      <Stethoscope className="w-4 h-4" /> Department
                    </label>
                    <select
                      {...register("department")}
                      className={`w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all ${errors.department ? "ring-2 ring-red-500" : ""}`}
                    >
                      <option value="">Select Department</option>
                      <option value="general">General Consultation</option>
                      <option value="maternity">Maternity & Obstetrics</option>
                      <option value="dental">Dental Clinic</option>
                      <option value="optical">Optical Clinic</option>
                      <option value="renal">Renal Dialysis</option>
                    </select>
                    {errors.department && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.department.message}</p>}
                  </div>
                </div>

                {/* Reason */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-near-black/40 flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Reason for Visit
                  </label>
                  <textarea
                    {...register("reason")}
                    rows={4}
                    className={`w-full bg-secondary/50 py-4 px-6 outline-none focus:ring-2 focus:ring-primary rounded-sm transition-all ${errors.reason ? "ring-2 ring-red-500" : ""}`}
                    placeholder="Briefly describe your symptoms or reason for the appointment"
                  ></textarea>
                  {errors.reason && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{errors.reason.message}</p>}
                </div>

                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-primary text-white py-6 text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? "Processing..." : "Submit Appointment Request"}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-primary/10 flex items-center justify-center mx-auto mb-8 rounded-full">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-playfair font-bold text-near-black mb-4">Request Received!</h2>
                <p className="text-near-black/60 max-w-md mx-auto mb-12">
                  Thank you for choosing Tanaka Nursing Home. Our patient coordination team will review your request and contact you shortly to confirm your appointment.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-primary font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1"
                >
                  Book another appointment
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
