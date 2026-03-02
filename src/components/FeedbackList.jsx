import FeedbackCard from "./FeedbackCard";

function FeedbackList({feedbacks}) {

    return (
        <>
            {feedbacks.length < 1? <div className="py-5 fw-bolder">No Data Yet</div>: feedbacks.map((v, i) => <FeedbackCard key={i} keyo={i} fullname={v.fullname} email={v.email} imgurl={v.imgurl} issuecategory={v.issuecategory} priority={v.priority} timestamp={v.timestamp} />)}
        </>
    );
}

export default FeedbackList;