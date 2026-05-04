import { forwardRef } from 'react';

const FormInput = forwardRef(function FormInput(
  {
    label,
    name,
    type = 'text',
    placeholder,
    error,
    options,
    rows,
    className = '',
    variant = 'light',
    required = false,
    ...props
  },
  ref
) {
  const inputVariants = {
    light: 'bg-white border-border-soft text-text-dark placeholder:text-text-light focus:border-primary focus:ring-primary/20',
    dark: 'bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-gold focus:ring-gold/20 backdrop-blur-md',
  };

  const baseInputClasses = `w-full px-5 py-4 rounded-2xl border text-[15px] focus:outline-none focus:ring-4 transition-all duration-300 ${inputVariants[variant]}`;
  
  const errorClasses = error ? '!border-red-500 !ring-red-500/20' : '';

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className={`text-sm font-semibold mb-1 px-1 ${variant === 'dark' ? 'text-white/90' : 'text-text-dark'}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {type === 'select' ? (
        <select
          id={name}
          name={name}
          ref={ref}
          className={`${baseInputClasses} ${errorClasses} appearance-none cursor-pointer`}
          {...props}
        >
          <option value="">{placeholder || 'Select...'}</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          ref={ref}
          rows={rows || 4}
          placeholder={placeholder}
          className={`${baseInputClasses} ${errorClasses} resize-none`}
          {...props}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          ref={ref}
          placeholder={placeholder}
          className={`${baseInputClasses} ${errorClasses}`}
          {...props}
        />
      )}

      {error && (
        <p className="text-xs text-primary font-medium mt-0.5">{error}</p>
      )}
    </div>
  );
});

export default FormInput;
