"use client";
import { builder } from "@builder.io/react";

console.log('whats inside', process?.env?.NEXT_PUBLIC_BUILDER_API_KEY);

const apiKey: string = process?.env?.NEXT_PUBLIC_BUILDER_API_KEY || "";
builder.init(apiKey);
