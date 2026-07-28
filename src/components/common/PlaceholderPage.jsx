function PlaceholderPage({ title, description, type = "app" }) {
  if (type === "auth") {
    return (
      <section className="w-full max-w-md">
        <p className="text-sm font-semibold text-blue-600">StudySprint</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-3 leading-7 text-slate-600">{description}</p>

        <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center">
          <p className="font-medium text-slate-700">{title} form</p>
          <p className="mt-2 text-sm text-slate-500">
            We’ll build this screen in the next phase.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold text-blue-600">StudySprint</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          {description}
        </p>

        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center sm:p-10">
          <p className="font-medium text-slate-700">
            {title} content will be built here.
          </p>
        </div>
      </div>
    </section>
  );
}

export default PlaceholderPage;
