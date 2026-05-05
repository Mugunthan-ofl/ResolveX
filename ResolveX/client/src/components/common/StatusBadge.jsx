const StatusBadge = ({ status }) => {
    return (
        <span className={`status-badge status-${status.toLowerCase().replace(' ', '-')}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
