import { useState } from "react";
import { send } from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SERVICE = "service_61gzyqb";
const PUBLIC_KEY = "q0smJsqHpwvQxjL_M";
const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const empty = { from_name: "", from_email: "", message: "" };

// Fields use the shared .field style
const inputCls = "field";

const Field = ({ id, label, children }) => (
  <label htmlFor={id} className="block">
    <span className="mb-1.5 block text-[13px] font-medium text-muted">{label}</span>
    {children}
  </label>
);

const Form = () => {
  const [v, setV] = useState(empty);
  const [loading, setLoading] = useState(false);
  const onChange = (e) => setV((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(v.from_email)) return toast.error("Please enter a valid email address.");
    setLoading(true);
    try {
      await send(SERVICE, "template_ymmflil", v, PUBLIC_KEY);
      // Auto-reply to the sender; don't fail the whole submit if only this one fails.
      send(SERVICE, "template_d9klg4t", { to_name: v.from_name, to_email: v.from_email, from_name: "Rohit Chand", from_email: "rohitchand.work@gmail.com" }, PUBLIC_KEY).catch(() => {});
      toast.success("Thanks — your message is on its way. I'll reply soon.");
      setV(empty);
    } catch (err) {
      console.error(err);
      toast.error("Couldn't send the message. Please email me directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <ToastContainer position="bottom-right" theme="light" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="from_name" label="Your name">
          <input id="from_name" name="from_name" required value={v.from_name} onChange={onChange} className={inputCls} autoComplete="name" />
        </Field>
        <Field id="from_email" label="Email">
          <input id="from_email" name="from_email" type="email" required value={v.from_email} onChange={onChange} className={inputCls} autoComplete="email" />
        </Field>
      </div>
      <Field id="message" label="Message">
        <textarea id="message" name="message" required rows={4} value={v.message} onChange={onChange} placeholder="The role, the team, or the product you're building" className={`${inputCls} resize-none`} />
      </Field>
      <button type="submit" disabled={loading}
        className="btn-solid justify-self-start disabled:opacity-60">
        {loading ? "Sending…" : "Send message"}
      </button>
    </form>
  );
};

export default Form;
