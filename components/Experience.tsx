"use client";
import dynamic from "next/dynamic";
import Gate from "./Gate";
const Petals = dynamic(() => import("./Petals"), { ssr: false });

export default function Experience() {
  return (<><Petals /><Gate /></>);
}
