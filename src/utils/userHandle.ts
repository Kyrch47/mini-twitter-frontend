function toUserHandle(name: string | null | undefined) {
  if (!name) {
    return null;
  }

  const normalizedName = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "")
    .replace(/[^a-zA-Z0-9_]/g, "")
    .toLowerCase();

  if (normalizedName.length === 0) {
    return null;
  }

  return `@${normalizedName}`;
}

export { toUserHandle };
