import { useEffect } from 'react'

function TitleEffect() {
  useEffect(() => {
    document.title = ' React - Effect & Props'
  }, [])

  return (
    <p>
      Judul tab browser sudah diubah
    </p>
  )
}

export default TitleEffect
