export default function Section({ dark = false, className = '', containerClassName = '', children, ...props }) {
  return (
    <section
      className={`py-16 md:py-28 ${dark ? 'bg-dark text-dark-text' : ''} ${className}`}
      {...props}
    >
      <div className={`max-w-container mx-auto px-6 md:px-16 ${containerClassName}`}>{children}</div>
    </section>
  );
}
