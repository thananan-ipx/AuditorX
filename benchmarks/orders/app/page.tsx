"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { catalog, type Order, type Desk } from "./model";

async function post(input: object) {
  const response = await fetch("/api/desk", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw Error("Request failed");
}

function Editor({
  desk,
  order,
  onClose,
  onSaved,
}: {
  desk: Desk;
  order: Order | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [customer, setCustomer] = useState(order?.customer ?? "");
  const [note, setNote] = useState(order?.note ?? "");
  const [category, setCategory] = useState(
    order && catalog.Games.includes(order.product) ? "Games" : "Books",
  );
  const [product, setProduct] = useState(order?.product ?? "");
  const [items, setItems] = useState<string[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [attempt, retry] = useState(0);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const intent = useRef({ body: "", operation: "" });
  useEffect(() => {
    let current = true;
    const controller = new AbortController();
    fetch("/api/catalog?category=" + category, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error();
        return response.json();
      })
      .then((data) => {
        if (current) setItems(data.items);
      })
      .catch(() => {
        if (current) setLoadError(true);
      });
    return () => {
      current = false;
      controller.abort();
    };
  }, [category, attempt]);
  const customers = [...new Set(desk.orders.map((x) => x.customer))];
  const suggestions = customers.filter((x) =>
    x.toLowerCase().includes(customer.toLowerCase()),
  );
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (
      busy.current ||
      !customers.includes(customer) ||
      !items.includes(product) ||
      !note.trim()
    )
      return;
    busy.current = true;
    setSaving(true);
    setFailed(false);
    const values = {
      team: desk.team,
      id: order?.id ?? null,
      customer,
      product,
      note,
    };
    const body = JSON.stringify(values);
    if (intent.current.body !== body)
      intent.current = { body, operation: crypto.randomUUID() };
    try {
      await post({ ...values, operation: intent.current.operation });
    } catch {
      busy.current = false;
      setSaving(false);
      setFailed(true);
      return;
    }
    onSaved();
  }
  return (
    <form onSubmit={submit}>
      <h2>{order ? "Edit order" : "New order"}</h2>
      <fieldset disabled={saving}>
        <label>
          Find customer
          <input
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            required
          />
        </label>
        {!customers.includes(customer) && (
          <div className="options">
            {suggestions.length ? (
              suggestions.map((x) => (
                <button key={x} type="button" onClick={() => setCustomer(x)}>
                  {x}
                </button>
              ))
            ) : (
              <span>No matching customers</span>
            )}
          </div>
        )}
        <label>
          Category
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setItems([]);
              setProduct("");
              setLoadError(false);
            }}
          >
            <option>Books</option>
            <option>Games</option>
          </select>
        </label>
        <label>
          Product
          <select
            value={product}
            required
            disabled={!items.length}
            onChange={(e) => setProduct(e.target.value)}
          >
            <option value="">Choose product</option>
            {items.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        {loadError ? (
          <button
            type="button"
            onClick={() => {
              setLoadError(false);
              retry((x) => x + 1);
            }}
          >
            Retry products
          </button>
        ) : (
          !items.length && <span role="status">Loading products…</span>
        )}
        <label>
          Note
          <input
            maxLength={120}
            required
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>
        {failed && (
          <p role="alert">Save unconfirmed. Check details or retry.</p>
        )}
        <div className="row">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="primary"
            disabled={
              !customers.includes(customer) ||
              !items.includes(product) ||
              !note.trim()
            }
          >
            {saving ? "Saving…" : "Save order"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}

export default function Page() {
  const [desk, setDesk] = useState<Desk | null>(null);
  const [role, setRole] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [edit, setEdit] = useState<Order | null | undefined>();
  const [message, setMessage] = useState("");
  const generation = useRef(0);
  async function refresh(saved = false) {
    const version = ++generation.current;
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/desk");
      if (!response.ok) throw Error();
      const result: Desk = await response.json();
      if (version === generation.current) setDesk(result);
    } catch {
      if (version === generation.current)
        setMessage(saved ? "Saved. Refresh failed." : "Could not load orders.");
    } finally {
      if (version === generation.current) setLoading(false);
    }
  }
  async function login(next: string) {
    ++generation.current;
    setEdit(undefined);
    setDesk(null);
    setMessage("");
    setFilter("");
    setPage(0);
    setRole("");
    setLoading(false);
    setLoginError(false);
    try {
      await post({ action: "login", role: next });
    } catch {
      setLoginError(true);
      return;
    }
    setRole(next);
    void refresh();
  }
  const [switching, setSwitching] = useState(false);
  const rows =
    desk?.orders.filter((x) =>
      (x.customer + " " + x.product + " " + x.note)
        .toLowerCase()
        .includes(filter.toLowerCase()),
    ) ?? [];
  return (
    <main>
      <header>
        <strong>AuditorX / Order lab</strong>
        <label>
          Demo account
          <select
            disabled={switching || edit !== undefined}
            value={role}
            onChange={(e) => {
              setSwitching(true);
              void login(e.target.value).finally(() => setSwitching(false));
            }}
          >
            <option value="" disabled>
              Select account
            </option>
            {["North", "South", "Viewer"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </header>
      <div className="row">
        <h1>Orders</h1>
        {desk?.write && edit === undefined && (
          <button className="primary" onClick={() => setEdit(null)}>
            New order
          </button>
        )}
      </div>
      {!role && (
        <p>
          {loginError
            ? "Sign-in failed. Select an account again."
            : "Choose North or South to edit, or Viewer for read-only access."}
        </p>
      )}
      {loading && <p role="status">Loading orders…</p>}
      {message && (
        <p role="alert">
          {message} <button onClick={() => refresh()}>Retry load</button>
        </p>
      )}
      {desk && (
        <div className="grid">
          <section>
            <div className="row">
              <input
                aria-label="Filter orders"
                placeholder="Search orders"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setPage(0);
                }}
              />
              <button disabled={loading} onClick={() => refresh()}>
                Refresh
              </button>
            </div>
            {!rows.length && <p>No matching orders</p>}
            {rows.slice(page * 4, page * 4 + 4).map((x) => (
              <article key={x.id}>
                <div>
                  <strong>{x.customer}</strong>
                  <p>
                    {x.product} · {x.note}
                  </p>
                </div>
                {desk.write && (
                  <button
                    disabled={edit !== undefined}
                    onClick={() => setEdit(x)}
                  >
                    Edit
                  </button>
                )}
              </article>
            ))}
            <footer>
              <button disabled={!page} onClick={() => setPage(page - 1)}>
                Previous
              </button>
              <span>{rows.length} orders</span>
              <button
                disabled={(page + 1) * 4 >= rows.length}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </footer>
          </section>
          {edit !== undefined && (
            <Editor
              desk={desk}
              order={edit}
              onClose={() => setEdit(undefined)}
              onSaved={() => {
                setEdit(undefined);
                setPage(0);
                setFilter("");
                void refresh(true);
              }}
            />
          )}
        </div>
      )}
    </main>
  );
}
