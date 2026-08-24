import { useEffect, useState } from "react"


function EditSubscriptionModal({
  subscription,
  subscriptions,
  onClose,
  onSave
}) {

  const [selectedPlanId, setSelectedPlanId] = useState(
    subscription.planId
  )


  const service = subscriptions.services.find(
    (service) =>
      service.id === subscription.serviceId
  )


  if (!service) {
    return null
  }


  const selectedPlan = service.plans.find(
    (plan) =>
      plan.id === selectedPlanId
  )


  const handleSubmit = (e) => {

    e.preventDefault()

    if (!selectedPlan) {
      return
    }


    const updatedSubscription = {

      ...subscription,

      planId: selectedPlan.id,

      planName: selectedPlan.name,

      price: selectedPlan.price,

      currency: selectedPlan.currency,

      period: selectedPlan.period

    }

    onSave(updatedSubscription)
  }


  return (

    <div
      id="edit-subscription-modal"
      className="modal-overlay"
      onClick={onClose}
    >

      <div
        id="edit-subscription-content"
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="edit-modal-header">

          <div>

            <h2 className="modal-title">
              Aboneliği Düzenle
            </h2>

            <p className="modal-description">
              Paket bilgilerini güncelleyebilirsin.
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="icon-button"
            aria-label="Modalı kapat"
          >
            ×
          </button>

        </div>


        <form
          id="edit-subscription-form"
          onSubmit={handleSubmit}
          className="edit-modal-form"
        >

          <div className="edit-form-group">

            <label
              htmlFor="edit-service"
              className="form-label"
            >
              Servis
            </label>

            <input
              id="edit-service"
              type="text"
              value={service.name}
              disabled
              className="form-input form-disabled"
            />

          </div>


          <div className="edit-form-group">

            <label
              htmlFor="edit-plan"
              className="form-label"
            >
              Paket
            </label>

            <select
              id="edit-plan"
              value={selectedPlanId}
              onChange={(e) =>
                setSelectedPlanId(e.target.value)
              }
              className="form-select"
            >

              {service.plans.map((plan) => (

                <option
                  key={plan.id}
                  value={plan.id}
                >
                  {plan.name}
                </option>

              ))}

            </select>

          </div>


          <div className="edit-form-group">

            <label className="form-label">
              Ücret
            </label>

            <div className="edit-price">

              <span className="edit-price-value">

                {selectedPlan?.price.toLocaleString(
                  "tr-TR",
                  {
                    style: "currency",
                    currency: selectedPlan?.currency
                  }
                )}

              </span>

              <span className="edit-price-period">
                / {selectedPlan?.period}
              </span>

            </div>

          </div>


          <div className="modal-actions">

            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              İptal
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              Kaydet
            </button>

          </div>

        </form>

      </div>

    </div>

  )
}

export default EditSubscriptionModal