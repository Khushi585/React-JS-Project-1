const CardUi = (props) => {
    return (
        <>
            <div className="card shadow border-0">
                <img src={props.image} alt="" />

                <div className="card-body">
                    <h5 className="card-title">{props.title}</h5>
                    <p className="card-text">{props.para}</p>
                </div>

            </div>
        </>
    )
}

export default CardUi