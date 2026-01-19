"use client"
import React from "react"
import { motion } from "framer-motion"

export const TestimonialsColumn = (props: {
  className?: string
  testimonials: Array<{
    text: string
    image: string
    name: string
    location: string
  }>
  duration?: number
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-5 pb-5"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, name, location }, i) => (
                <div
                  className="p-7 md:p-8 bg-background border border-border/60 shadow-luxury hover:shadow-luxury-lg transition-all duration-500 max-w-xs w-full group"
                  key={i}
                >
                  {/* Quote mark */}
                  <div className="text-gold/20 text-5xl font-serif leading-none mb-3 -mt-2">"</div>
                  
                  {/* Stars */}
                  <div className="flex gap-1 text-gold mb-4">
                    {[...Array(5)].map((_, starIndex) => (
                      <svg
                        key={starIndex}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ))}
                  </div>
                  
                  {/* Testimonial text */}
                  <p className="text-muted-foreground text-sm font-sans font-light leading-relaxed tracking-wide">
                    {text}
                  </p>
                  
                  {/* Divider */}
                  <div className="h-px w-12 bg-gold/30 my-5 group-hover:w-16 transition-all duration-500" />
                  
                  {/* Author */}
                  <div className="flex flex-col">
                    <span className="font-sans font-medium text-sm tracking-wide text-foreground">{name}</span>
                    <span className="text-muted-foreground text-xs font-sans font-light tracking-wide mt-0.5">
                      {location}
                    </span>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  )
}
