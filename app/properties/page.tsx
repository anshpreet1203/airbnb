import { getCurrentUser } from "../actions/getCurrentUser";
import getlistings from "../actions/getListings";
import getReservation from "../actions/getReservations";
import EmptyState from "../components/EmptyState";
import PropertiesClient from "./PropertiesClient";

const PropertiesPage = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return <EmptyState title="Unauthorized" subtitle="Please Login" />;
  }

  const listings = await getlistings({ userId: currentUser.id });
  if (listings.length === 0) {
    return (
      <EmptyState
        title="No properties Found"
        subtitle="Looks like you have no properties"
      />
    );
  }
  return (
    <div>
      <PropertiesClient
        listings={listings.map((listing) => ({
          ...listing,
          createdAt: listing.createdAt.toISOString(),
        }))}
        currentUser={
          currentUser
            ? {
                ...currentUser,
                createdAt: currentUser.createdAt.toISOString(),
                updatedAt: currentUser.updatedAt.toISOString(),
                emailVerified: currentUser.emailVerified
                  ? currentUser.emailVerified.toISOString()
                  : null,
              }
            : null
        }
      />
    </div>
  );
};

export default PropertiesPage;
