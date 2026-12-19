export default function Contact() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="mb-3 text-2xl font-bold text-slate-900">
        Contactez-nous
      </h1>
      <p className="text-slate-600">
        Une question ? Écrivez-nous à{" "}
        <span className="font-semibold text-emerald-600">
          contact@monapp.sn
        </span>
      </p>
    </div>
  );
}