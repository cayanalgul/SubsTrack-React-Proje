
function DeleteConfirming({
    onClose,
    onConfirm,
    subscription
}) {

    return (

        <div
            id="delete-confirm-overlay"
            className="modal-overlay"
            onClick={onClose}
        >

            <div
                id="delete-confirm-modal"
                className="modal-content delete-confirm-modal"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="icon-box icon-box-danger">
                    !
                </div>


                <h2 className="modal-title">
                    Aboneliği Sil
                </h2>


                <p className="delete-confirm-message">

                    <span className="delete-confirm-service">
                        {subscription?.serviceName}
                    </span>{" "}

                    aboneliğini silmek istediğinize emin misiniz?

                </p>


                <p className="delete-confirm-note">
                    Bu abonelik aktif abonelikler listesinden kaldırılacaktır.
                </p>


                <div className="modal-actions">

                    <button
                        type="button"
                        onClick={onClose}
                        className="btn btn-secondary"
                    >
                        İptal
                    </button>


                    <button
                        type="button"
                        onClick={onConfirm}
                        className="btn btn-danger"
                    >
                        Aboneliği Sil
                    </button>

                </div>

            </div>

        </div>

    )
}


export default DeleteConfirming