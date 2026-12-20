import { useState } from "react";
import { send } from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SERVICE = "service_61gzyqb";
const PUBLIC_KEY = "q0smJsqHpwvQxjL_M";
const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const empty = { from_name: "", from_email: "", message: "" };

const Field = ({ label, children }) => (
  <label className="flex flex-col gap-2">
    <span className="text-xs font-medium uppercase tracking-wider text-mist-500">{label}</span>
    {children}
  </label>
);

const inputCls =
  "rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-white placeholder:text-mist-500/60 outline-none transition duration-300 hover:border-white/20 focus:border-lime-400/60 focus:bg-ink-950 focus:shadow-[0_0_0_4px_rgba(200,247,58,0.08),0_0_30px_-10px_rgba(46,230,245,0.5)]";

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
      toast.success("Thanks! Your message is on its way — I'll get back to you soon.");
      setV(empty);
    } catch (err) {
      console.error(err);
      toast.error("Couldn't send the message. Please email me directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <ToastContainer position="bottom-right" theme="dark" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input name="from_name" required value={v.from_name} onChange={onChange} placeholder="Jane Doe" className={inputCls} autoComplete="name" />
        </Field>
        <Field label="Email">
          <input name="from_email" type="email" required value={v.from_email} onChange={onChange} placeholder="jane@company.com" className={inputCls} autoComplete="email" />
        </Field>
      </div>
      <Field label="Message">
        <textarea name="message" required rows={5} value={v.message} onChange={onChange} placeholder="Tell me about the role or project…" className={`${inputCls} resize-none`} />
      </Field>
      <button type="submit" disabled={loading} className="btn-primary self-start disabled:opacity-60">
        {loading ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 50 50"><circle className="spin-path" cx="25" cy="25" r="20" fill="none" strokeWidth="5" /></svg>
            Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
};

export default Form;
