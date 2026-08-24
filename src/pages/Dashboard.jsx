import subscriptions from "../data/subscriptions.json"
import { useEffect, useState } from "react"
import DeleteConfirmModal from "../components/dashboard/DeleteConfirming"
import EditSubscriptionModal from "../components/dashboard/EditSubscription"
import SubscriptionAdd from "../components/dashboard/SubscriptionAdd"
import SubscriptionList from "../components/dashboard/SubscriptionList"
import Chart from "../components/dashboard/Chart"
import "../style/dashboard.css"

function Dashboard() {

  const [userSubscriptions, setUserSubscriptions] = useState([])

  const [selectedPlans, setSelectedPlans] = useState({})
  const [editingSubscription, setEditingSubscription] = useState(null)

  const [deletingSubscription, setDeletingSubscription] = useState(null)

  useEffect(() => {

    const savedSubscriptions =
      JSON.parse(
        localStorage.getItem("userSubscriptions")
      ) || []

    setUserSubscriptions(savedSubscriptions)

  }, [])

  const handleAddSubscription = (service, plan) => {

    // Bu servisin daha önce eklenip eklenmediğini kontrol et
    const alreadyExists = userSubscriptions.some(
      (subscription) =>
        subscription.serviceId === service.id &&
        subscription.endDate === null
    )

    if (alreadyExists) {
      return
    }

    const newSubscription = {
      id: Date.now(),
      serviceId: service.id,
      serviceName: service.name,
      serviceDomain: service.domain,
      planId: plan.id,
      planName: plan.name,
      price: plan.price,
      currency: plan.currency,
      period: plan.period,
      startDate: new Date().toISOString().split("T")[0],
      endDate: null
    }

    const updatedSubscriptions = [
      ...userSubscriptions,
      newSubscription
    ]

    setUserSubscriptions(updatedSubscriptions)

    localStorage.setItem(
      "userSubscriptions",
      JSON.stringify(updatedSubscriptions)
    )
  }


  const handleDeleteSubscription = () => {

    if (!deletingSubscription) {
      return
    }

    const updatedSubscriptions = userSubscriptions.map(
      (subscription) =>
        subscription.id === deletingSubscription.id
          ? {
            ...subscription,
            endDate: new Date().toISOString()
          }
          : subscription
    )

    setUserSubscriptions(updatedSubscriptions)

    localStorage.setItem(
      "userSubscriptions",
      JSON.stringify(updatedSubscriptions)
    )

    setDeletingSubscription(null)
  }


  const handleEditSubscription = (updatedSubscription) => {

    const updatedSubscriptions = userSubscriptions.map(
      (subscription) =>
        subscription.id === updatedSubscription.id
          ? updatedSubscription
          : subscription
    )

    setUserSubscriptions(updatedSubscriptions)

    localStorage.setItem(
      "userSubscriptions",
      JSON.stringify(updatedSubscriptions)
    )

    setEditingSubscription(null)
  }

  return (
    <main
      id="dashboard-page"
      className="dashboard-page min-h-screen pt-20"
    >
      <div
        id="dashboard-container"
        className="dashboard-container max-w-350 mx-auto px-8 py-10"
      >



        {/* Grafik + Güncel Abonelikler */}

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-6 mt-8">

          {/* Grafik */}

          
            <Chart subscriptions={userSubscriptions}/>
          


          {/* Güncel Abonelikler */}

          <div className="dashboard-section">
            <SubscriptionList
              subscriptions={userSubscriptions}
              onEdit={setEditingSubscription}
              onDelete={setDeletingSubscription}
            />
          </div>

        </div>


        {/* Abonelik Paketleri */}

      
          <SubscriptionAdd
            subscriptions={subscriptions}
            userSubscriptions={userSubscriptions}
            selectedPlans={selectedPlans}
            setSelectedPlans={setSelectedPlans}
            onAdd={handleAddSubscription}
          />
        

      </div>


      {/* Edit Modal */}

      {editingSubscription && (
        <EditSubscriptionModal
          subscription={editingSubscription}
          subscriptions={subscriptions}
          onClose={() => setEditingSubscription(null)}
          onSave={handleEditSubscription}
        />
      )}


      {/* Delete Modal */}

      {deletingSubscription && (
        <DeleteConfirmModal
          subscription={deletingSubscription}
          onClose={() => setDeletingSubscription(null)}
          onConfirm={handleDeleteSubscription}
        />
      )}

    </main>
  )
}

export default Dashboard