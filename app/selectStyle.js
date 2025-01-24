export const styles = {
  control: (baseStyles, state) => ({
    ...baseStyles,
    background: "#ffffff",
    border: "1px solid #cccccc", // Matches the input field border
    borderRadius: "4px", // Rounded corners like the input field
    padding: "4px",
    outline: "none",
    color: "#162614",
    boxShadow: state.isFocused ? "0 0 0 1px #333333" : "0 0 0 1px #333333", // Optional subtle shadow for focus
  }),
  menu: (baseStyles) => ({
    ...baseStyles,
    backgroundColor: "#ffffff", // Matches input field
    borderRadius: "4px", // Matches input field corners
    border: "1px solid #cccccc", // Adds a border to dropdown
    marginTop: "4px", // Slight gap below the input field
  }),
  menuList: (baseStyles) => ({
    ...baseStyles,
    padding: "0",
  }),
  option: (baseStyles, state) => ({
    ...baseStyles,
    backgroundColor: state.isFocused ? "#f0f0f0" : "#ffffff", // Light hover effect
    color: "#162614",
    padding: "8px 12px",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: "#eaeaea",
    },
  }),
  singleValue: (baseStyles) => ({
    ...baseStyles,
    color: "#162614", // Text matches input
  }),
  placeholder: (baseStyles) => ({
    ...baseStyles,
    color: "#8a8a8a", // Similar to input placeholder
  }),
  input: (baseStyles) => ({
    ...baseStyles,
    color: "#162614", // Text while typing matches input
  }),
};
