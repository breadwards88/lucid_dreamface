const endDateSentencePattern = /(?:\r?\n)?(?:This dream will be complete by |To be completed by )\d{1,2}\/\d{1,2}\/\d{4}\.?$/;

export const removeEndDateSentence = (description) =>
    description.replace(endDateSentencePattern, "").trimEnd();

export const addEndDateSentence = (description, endDate) =>
    `${removeEndDateSentence(description)}\nThis dream will be complete by ${endDate.toLocaleDateString("en-US")}.`;

export const getEndDateFromDescription = (description) => {
    const match = (typeof description === "string" ? description : "").match(
        /(?:This dream will be complete by |To be completed by )(\d{1,2})\/(\d{1,2})\/(\d{4})\.?$/
    );
    if (!match) {
        return new Date();
    }

    const month = Number(match[1]);
    const day = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(year, month - 1, day);

    return date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day
        ? date
        : new Date();
};
