function HelloButton() {
  const handleClick = () => {
    alert('Hello React')
  }

  return (
    <button type="button" className="hello-button" onClick={handleClick}>
      Klik Saya
    </button>
  )
}

export default HelloButton
