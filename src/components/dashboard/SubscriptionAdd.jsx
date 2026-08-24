

function SubscriptionAdd({
    subscriptions,
    userSubscriptions,
    selectedPlans,
    setSelectedPlans,
    onAdd
}) {

    

    return (

        <section
            id="subscription-add-section"
            className="card subscription-add"
        >

            <div className="section-header">

                <div>

                    <h2 className="section-title" style={{paddingLeft: '0px'}}>
                        Abonelik Paketleri
                    </h2>

                    <p className="section-description">
                        Kullanmak istediğin abonelik paketini ekleyebilirsin.
                    </p>

                </div>

            </div>


            <div
                id="subscription-add-list"
                className="subscription-add-list custom-scrollbar"
            >

                {subscriptions.services.map((service) => {

                    const isAlreadyAdded =
                        userSubscriptions.some(
                            (subscription) =>
                                subscription.serviceId === service.id &&
                                subscription.endDate === null
                        )


                    const selectedPlanId =
                        selectedPlans[service.id] ||
                        service.plans[0].id


                    const selectedPlan =
                        service.plans.find(
                            (plan) =>
                                plan.id === selectedPlanId
                        )
                    
                        
                    const apiKey = import.meta.env.VITE_LOGO_DEV_KEY
                    const url = `https://img.logo.dev/${service.domain}?token=${apiKey}&size=64&format=png&`

                    return (

                        <div
                            key={service.id}
                            id={`service-${service.id}`}
                            className="subscription-add-item"
                        >

                            <div className="add-service">
                                <div className="service-logo">

                                    <img
                                        src={url}
                                        alt={`${service.name} logo`}
                                        className="service-logo"
                                    />

                                </div>

                                <div>

                                    <p className="add-service-name">
                                        {service.name}
                                    </p>

                                    <p className="add-service-label">
                                        Abonelik
                                    </p>

                                </div>

                            </div>


                            <div className="add-plan">

                                <span className="add-field-label">
                                    Paket
                                </span>

                                <select
                                    id={`plan-${service.id}`}
                                    value={selectedPlanId}
                                    onChange={(e) => {

                                        setSelectedPlans({
                                            ...selectedPlans,
                                            [service.id]: e.target.value
                                        })

                                    }}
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


                            <div className="add-price">

                                <span className="add-field-label">
                                    Ücret
                                </span>

                                <p className="add-price-value">

                                    {selectedPlan.price.toLocaleString(
                                        "tr-TR",
                                        {
                                            style: "currency",
                                            currency: selectedPlan.currency
                                        }
                                    )}

                                    <span className="add-price-period">
                                        / {selectedPlan.period}
                                    </span>

                                </p>

                            </div>


                            <div className="add-action">

                                <button
                                    id={`add-${service.id}`}
                                    type="button"
                                    disabled={isAlreadyAdded}
                                    onClick={() =>
                                        onAdd(service, selectedPlan)
                                    }
                                    className={
                                        isAlreadyAdded
                                            ? "btn btn-disabled"
                                            : "btn btn-primary"
                                    }
                                >

                                    {isAlreadyAdded
                                        ? "Zaten Ekli"
                                        : "+ Ekle"}

                                </button>

                            </div>

                        </div>

                    )

                })}

            </div>

        </section>

    )
}


export default SubscriptionAdd