function SubscriptionList({
    subscriptions,
    onEdit,
    onDelete
}) {

    const activeSubscriptions = subscriptions.filter(
        (subscription) => !subscription.endDate
    )


    return (

        <div
            id="current-subscriptions"
            className="card subscription-list"
        >

            <div className="section-header">

                <div>

                    <h2 className="section-title">
                        Güncel Abonelikler
                    </h2>

                </div>


                <span className="badge">
                    {activeSubscriptions.length}
                </span>

            </div>


            <div className="subscription-items custom-scrollbar">

                {activeSubscriptions.length === 0 ? (

                    <div className="empty-state">

                        <div className="icon-box">
                            +
                        </div>

                        <p>
                            Henüz abonelik eklenmedi.
                        </p>

                    </div>

                ) : (

                    activeSubscriptions.map((subscription) => (

                        <div
                            key={subscription.id}
                            id={`subscription-${subscription.id}`}
                            className="subscription-item"
                        >

                            <div className="subscription-info">

                                <div className="service-logo-box">
                                    <img
                                        src={`https://img.logo.dev/${subscription.serviceDomain}?token=${import.meta.env.VITE_LOGO_DEV_KEY}&size=64&format=png`}
                                        alt={`${subscription.serviceName} logo`}
                                        className="service-logo"
                                    />

                                </div>


                                <div className="subscription-details">

                                    <p className="subscription-name">
                                        {subscription.serviceName}
                                    </p>

                                    <p className="subscription-plan">
                                        {subscription.planName}
                                    </p>

                                </div>

                            </div>


                            <div className="subscription-actions">

                                <span className="subscription-price">

                                    {Number(subscription.price).toLocaleString(
                                        "tr-TR",
                                        {
                                            style: "currency",
                                            currency: subscription.currency
                                        }
                                    )}
                                 <span style={{fontWeight:"initial",color:"#706969"}}> / Ay</span>   
                                </span>


                                <div className="subscription-buttons">

                                    <button
                                        id={`edit-${subscription.id}`}
                                        type="button"
                                        onClick={() =>
                                            onEdit(subscription)
                                        }
                                        className="icon-button icon-button-primary"
                                        aria-label="Aboneliği düzenle"
                                    >
                                        ✎
                                    </button>


                                    <button
                                        id={`delete-${subscription.id}`}
                                        type="button"
                                        onClick={() =>
                                            onDelete(subscription)
                                        }
                                        className="icon-button icon-button-danger"
                                        aria-label="Aboneliği sil"
                                    >
                                        ×
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>

    )
}


export default SubscriptionList