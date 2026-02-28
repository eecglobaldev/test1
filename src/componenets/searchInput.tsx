"use client";

import { useEffect, useState } from "react";

interface Contact {
  id: number;
  name: string;
  email: string;
  role: string;
}

export const SearchInput = () => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);

  // Debounce logic
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 400);

    return () => clearTimeout(handler);
  }, [query]);

  // Fetch when debouncedQuery changes
  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    const fetchContacts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/contacts?q=${debouncedQuery}`);
        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [debouncedQuery]);

  return (
    <div className="w-full max-w-md mx-auto mt-10">
      <input
        type="text"
        placeholder="Search contacts..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-3 w-full rounded"
      />

      {loading && <p className="mt-2">Loading...</p>}

      {!loading && query && results.length === 0 && (
        <p className="mt-2">No results found</p>
      )}

      <ul className="mt-3 space-y-2">
        {results.map((contact) => (
          <li key={contact.id} className="border p-2 rounded">
            <p className="font-semibold">{contact.name}</p>
            <p className="text-sm text-gray-600">{contact.email}</p>
            <p className="text-xs">{contact.role}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
