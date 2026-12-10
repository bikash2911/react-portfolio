const InputField = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={name}
        className="text-[1.2rem] font-light sm:text-[1.4rem] xl:text-[1.6rem]"
      >
        {label}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="border border-gray-500 bg-[#20203a] rounded-md p-2 text-sm outline-none focus:border-blue-500 cursor-text sm:text-lg xl:text-xl"
      />
    </div>
  );
};

export default InputField;
