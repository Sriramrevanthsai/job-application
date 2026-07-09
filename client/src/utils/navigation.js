export const getDashboardPath = (role) => {
    if (role === "employer") {
        return "/all-jobs";
    }

    if (role === "coordinator") {
        return "/coordinator/review";
    }

    if (role === "recruiter") {
        return "/recruiter/review";
    }

    if (role === "candidate") {
        return "/my-jobs";
    }

    return "/all-posted-jobs";
};
