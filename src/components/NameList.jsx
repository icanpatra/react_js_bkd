function NameList({ names }) {
  return (
    <ul className="name-list">
      {names.map((name, index) => (
        <li key={`${name}-${index}`}>{name}</li>
      ))}
    </ul>
  )
}

export default NameList
