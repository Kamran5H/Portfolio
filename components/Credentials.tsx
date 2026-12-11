"use client";

import { useState } from "react";
import { CREDENTIALS, VAULT_ITEMS, type VaultItem } from "@/lib/site";
import VaultModal from "./VaultModal";

const groups = Array.from(new Set(CREDENTIALS.map((c) => c.group)));

export default function Credentials() {
  const [selected, setSelected] = useState<VaultItem | null>(null);
  const [open, setOpen] = useState(false);
  const request = (id: string) => {
    // An item with its own request entry uses it; the rest share the bundle.
    const target =
      VAULT_ITEMS.find((v) => v.id === id) ||
      VAULT_ITEMS.find((v) => v.id === "certificates-bundle") ||
      null;
    setSelected(target);
    setOpen(true);
  };
  return (
    <section
      id="credentials"
      className="section-shell credentials"
      aria-labelledby="credentials-title"
    >
      <p className="eyebrow">Credentials</p>
      <h2 id="credentials-title" className="credentials-heading">
        Certificates &amp; awards
      </h2>
      {groups.map((group) => (
        <div key={group} className="credentials-group">
          <h3 className="eyebrow">{group}</h3>
          <ul>
            {CREDENTIALS.filter((c) => c.group === group).map((c) => (
              <li key={c.id}>
                <p>
                  <span className="credential-title">{c.title}</span>{" "}
                  <span className="credential-meta">
                    {c.issuer} · {c.date}
                  </span>
                </p>
                {c.onRequest && (
                  <button
                    className="text-link"
                    onClick={() => request(c.id)}
                    aria-label={`Document on request: ${c.title}`}
                  >
                    Document on request
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {open && (
        <VaultModal
          isOpen={open}
          onClose={() => setOpen(false)}
          selectedItem={selected}
        />
      )}
    </section>
  );
}
