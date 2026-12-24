/** Keep distinct schemas distinct on case-insensitive filesystems such as macOS. */
export function caseSafeSchema(input) {
  const schema = structuredClone(input)
  const schemas = schema.components?.schemas || {}
  const reserved = new Set(
    Object.keys(schemas).map((name) => name.toLowerCase())
  )
  const seen = new Set()
  const aliases = new Map()
  for (const name of Object.keys(schemas).sort()) {
    if (seen.has(name.toLowerCase())) {
      let alias = `${name}Model`
      while (reserved.has(alias.toLowerCase())) alias += "Model"
      reserved.add(alias.toLowerCase())
      aliases.set(name, alias)
    }
    seen.add(name.toLowerCase())
  }
  for (const [name, alias] of aliases) {
    schemas[alias] = schemas[name]
    delete schemas[name]
  }
  function rewrite(value) {
    if (typeof value === "string") {
      for (const [name, alias] of aliases) {
        if (value === `#/components/schemas/${name}`)
          return `#/components/schemas/${alias}`
      }
      return value
    }
    if (Array.isArray(value)) return value.map(rewrite)
    if (value && typeof value === "object") {
      for (const key of Object.keys(value)) value[key] = rewrite(value[key])
    }
    return value
  }
  return rewrite(schema)
}
