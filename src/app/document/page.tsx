import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import { ProjectDocument } from "@/components/project-document";

export const metadata: Metadata = {
  title: "Document",
  description: "The full Neighbour Wheels project document.",
};

function readProjectDocument() {
  return readFileSync(path.join(process.cwd(), "content", "Neighbour Wheels project documentation.md"), "utf8");
}

export default function DocumentPage() {
  const source = readProjectDocument();

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-xs uppercase tracking-[0.16em] text-teal-mid">Full project document</p>
      <div className="mt-4">
        <ProjectDocument source={source} />
      </div>
    </main>
  );
}
