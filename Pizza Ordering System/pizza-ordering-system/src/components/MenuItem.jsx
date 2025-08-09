const MenuItem = ({image, name, price}) => {
  return (
    <div className="menuItem">
      <div style = {{backgroundImage: `url(${image})`}}>
      </div>
      <h1>{name}</h1>
      <p>₹{Math.floor(price * 50)}</p>
    </div>
  )
}

export default MenuItem
