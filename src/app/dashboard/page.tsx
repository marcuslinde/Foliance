import Main from "@/components/Main";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Foliance ⋅ Dashboard",
};

export default function page() {
  return <Main>dashboard</Main>;
}
