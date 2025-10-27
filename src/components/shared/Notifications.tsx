import React from 'react';

const Notifications = (props: any) => {
    const { notifications } = props;
    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-lg font-semibold text-blue-500">Notifications</h2>
            <ul className="mt-2">
                {notifications.length > 0 ? (
                    notifications.map((notification, index) => (
                        <li key={index} className="text-gray-300">
                            {notification}
                        </li>
                    ))
                ) : (
                    <li className="text-gray-500">No notifications available.</li>
                )}
            </ul>
        </div>
    );
};

export { Notifications };
export default Notifications;