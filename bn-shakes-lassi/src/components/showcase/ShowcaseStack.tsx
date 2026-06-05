"use client";

import { showcases } from "@/lib/data";
import ProductShowcase from "./ProductShowcase";

export default function ShowcaseStack() {
  return (
    <div id="showcases">
      {showcases.map((item, index) => (
        <ProductShowcase key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}
