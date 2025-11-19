import noteSchema from "../models/noteSchema.js";


export const create = async (req, res) => {

    try {
        const { title, description } = req.body;

        const existing = await noteSchema.findOne({ title, description, userId: req.userId });

        if (existing) {
            return res.status(400).json({
                success: false,
                message: "title,description alredy exist"
            })
        }

        const data = await noteSchema.create({
            title,
            description,
            userId: req.userId,
        });

        if (!data) {
            return res.status(500).json({
                success: false,
                message: " title,description not created",
            });
        }


        return res.status(201).json({
            success: true,
            message: "title,description created successfully",
            data,
        });


    } catch (error) {

        console.error("Error in addNote:", error);
        return res.status(500).json({
            success: false,
            message: "Could not access",
        });

    }

}

export const getAll = async (req, res) => {
    try {
        const d = await noteSchema.find({ userId: req.userId });
        if (!d) {
            return res.status(500).json({
                success: false,
                message: "note list not fetched",
            });
        }

        return res.status(200).json({
            success: true,
            message: "note list fetched successfully",
            data: d,
        });



    } catch (error) {
        console.error("Error in addNote:", error);
        return res.status(400).json({
            success: false,
            message: "note list not fetched",
        });

    }

}

export const updateList = async (req, res) => {

    try {
        const { title, description } = req.body;
        const noteid = req.params.id;

        const data = await noteSchema.findOne({ _id: noteid, userId: req.userId })
        if (!data) {
            return res.status(404).json({
                success: false,
                message: "note list not found",
            });
        }

        const existing = await noteSchema.findOne({
            title: title,
            description: description,
            userId: req.userId,
        })

        if (existing) {
            return res.status(400).json({
                success: false,
                message: "Title ,description already exists",
            });
        }
        data.title = title;
        data.description = description;
        data.updatedAt = Date.now();
        await data.save();

        return res.status(200).json({
            success: true,
            message: "noteList updated successfully",
            data: data,
        });


    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Could not update noteList ",
        });
    }
}


export const deleteList = async (req, res) => {
    try {
        const noteid = req.params.id;

        const data = await noteSchema.findOneAndDelete({
            _id: noteid,
            userId: req.userId
        });

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "note not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "note deleted successfully"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "server error"
        });
    }
};


