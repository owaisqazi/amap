/* eslint-disable react/prop-types */

const PaypalCard = ({message,helper,clas}) => {
  return (
    <div className="error">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className={`message-box _success ${clas}`}>
            <i className="fa fa-times-circle" aria-hidden="true"></i>
            <h2>{message}</h2>
            <p>{helper}</p>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default PaypalCard