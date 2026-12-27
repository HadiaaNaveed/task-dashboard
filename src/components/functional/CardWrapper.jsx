// Reusable container: whatever is placed inside it arrives as props.children.
export default function CardWrapper({ title, action, children }) {
  return (
    <section className="card">
      <div className="card-head">
        <h2>{title}</h2>
        {action && action}
      </div>
      {children}
    </section>
  );
}
