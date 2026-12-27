const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("fr-FR", { timeZone: "UTC" }) : "";

export default formatDate;