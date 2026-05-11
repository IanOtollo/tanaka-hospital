"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";


const photos = [
  { id: 1, category: "Facility", src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop", alt: "Tanaka Nursing Home Main Entrance" },
  { id: 2, category: "Facility", src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop", alt: "Modern Patient Ward" },
  { id: 3, category: "Medical Equipment", src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop", alt: "Advanced Diagnostic Imaging" },
  { id: 4, category: "Staff", src: "https://images.unsplash.com/photo-1559839734-2b71f1536753?q=80&w=2070&auto=format&fit=crop", alt: "Our Clinical Team" },
  { id: 5, category: "Medical Equipment", src: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop", alt: "Advanced Laboratory Services" },
  { id: 6, category: "Facility", src: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2070&auto=format&fit=crop", alt: "Surgical Theatre" },
  { id: 7, category: "Medical Equipment", src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop", alt: "Specialized Medical Tools" },
  { id: 8, category: "Staff", src: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=2070&auto=format&fit=crop", alt: "Nursing Staff in Action" },
  { id: 9, category: "Facility", src: "https://images.unsplash.com/photo-1538108149393-fdfd81895907?q=80&w=2028&auto=format&fit=crop", alt: "Hospital Hallway" },
  { id: 10, category: "Community Outreach", src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop", alt: "Medical Outreach 2024" },
  { id: 11, category: "Medical Equipment", src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce2?q=80&w=2070&auto=format&fit=crop", alt: "Pathology Analysis" },
  { id: 12, category: "Staff", src: "https://images.unsplash.com/photo-1527613463796-c3f5811ee9f5?q=80&w=2070&auto=format&fit=crop", alt: "Clinical Consultation" }
];

const categories = ["All", "Facility", "Medical Equipment", "Staff", "Community Outreach"];


export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState<null | typeof photos[0]>(null);

  const filteredPhotos = filter === "All" 
    ? photos 
    : photos.filter(p => p.category === filter);

  return (
    <div className="pt-24">
      <PageHeader
        label="Facility Tour"
        title="Facility Gallery"
        subtitle="Take a virtual tour of Tanaka Nursing Home — our modern clinical facilities and dedicated team in action."
        image="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1920&auto=format&fit=crop"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-16 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all rounded-sm border ${
                  filter === cat 
                    ? "bg-primary text-white border-primary" 
                    : "bg-white text-near-black/50 border-gray-100 hover:border-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredPhotos.map((photo) => (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="relative aspect-square group cursor-pointer overflow-hidden"
                  onClick={() => setSelectedPhoto(photo)}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Maximize2 className="text-white w-8 h-8" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform bg-white/90 p-4 backdrop-blur-sm">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{photo.category}</p>
                    <p className="text-xs font-bold text-near-black line-clamp-1">{photo.alt}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-near-black/95 flex items-center justify-center p-4 md:p-20"
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              className="absolute top-10 right-10 text-white hover:text-accent transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-10 h-10" />
            </button>
            <div className="relative w-full h-full max-w-6xl max-h-screen">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                fill
                className="object-contain"
              />
              <div className="absolute -bottom-16 left-0 right-0 text-center">
                <p className="text-white font-playfair text-xl">{selectedPhoto.alt}</p>
                <p className="text-accent text-xs uppercase tracking-widest font-bold mt-2">{selectedPhoto.category}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
