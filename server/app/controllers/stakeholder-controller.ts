import stakeholderService from "../services/stakeholder-service";
import { Readable } from "stream";
import { RequestHandler } from "express";
import {
  assertHasStakeholderAccess,
  getAuthenticatedUserId,
} from "../helpers/stakeholder-access";
import {
  StakeholderSearchParams,
  Stakeholder,
  ClaimParams,
  InsertStakeholderParams,
  RequestAssignmentParams,
  AssignParams,
  NeedsVerificationParams,
} from "../../types/stakeholder-types";
import { stringify } from "csv-stringify";

const search: RequestHandler<
  never,
  Stakeholder[] | { error: string },
  never,
  StakeholderSearchParams
> = async (req, res) => {
  try {
    if (req.query.distance && (!req.query.latitude || !req.query.longitude)) {
      res.status(404).json({
        error: "Bad request: needs latitude and longitude parameters",
      });
      return;
    }
    let categoryIds = req.query.categoryIds;
    if (!categoryIds) {
      // If no filter, just use active categories.
      categoryIds = [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
      ];
    } else if (typeof categoryIds === "string") {
      categoryIds = [categoryIds];
    }
    const params = { ...req.query, categoryIds };
    const resp = await stakeholderService.search(params);
    res.send(resp);
  } catch (err) {
    console.error(err);
    res.status(500);
  }
};

const getById: RequestHandler<
  { id: string },
  Stakeholder | { error: string },
  never,
  never
> = async (req, res) => {
  try {
    const stakeholderId = Number(req.params.id);
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await assertHasStakeholderAccess(req.user, stakeholderId);
    const resp = await stakeholderService.selectById(req.params.id);
    res.send(resp);
  } catch (err: any) {
    if (err.statusCode) {
      res.sendStatus(err.statusCode);
    } else if (err.code === 0) {
      res.sendStatus(404);
    } else {
      console.error(err);
      res.status(500);
    }
  }
};

const csv: RequestHandler<never, never, { ids: string[] }, never> = async (
  req,
  res
) => {
  try {
    const { ids } = req.body;
    res.setHeader("Content-Disposition", "attachment; filename=foodoasis.csv");
    res.setHeader("Content-Type", "text/csv");
    const resp = await stakeholderService.selectCsv(ids);
    Readable.from(resp)
      .pipe(
        stringify({
          header: true,
          cast: {
            string: (value) =>
              /^[=+\-@\t\r＝＋－＠]/.test(value) && Number.isNaN(Number(value))
                ? `'${value}`
                : value,
          },
          columns: {
            id: "ID",
            name: "Name",
            inactive: "Closed Permanently",
            inactive_temporary: "Closed for COVID",
            covidNotes: "Covid Notes",
            categories: "Category",
            parentOrganization: "Parent Organization",
            description: "Description",
            address1: "Address",
            address2: "Address2ndLine",
            city: "City",
            state: "State",
            zip: "Zip",
            latitude: "Latitude",
            longitude: "Longitude",
            neighborhoodName: "Neighborhood",
            tags: "Tags",
            email: "Email",
            phone: "Phone",
            phoneExt: "Phone Ext",
            hours: "Hours",
            hoursNotes: "Hours Notes",
            website: "Website",
            facebook: "Facebook",
            pinterest: "Pinterest",
            twitter: "Twitter",
            linkedin: "LinkedIn",
            instagram: "Instagram",
            requirements: "Eligibility Requirements",
            eligibilityNotes: "Eligibility Notes",
            languages: "Languages",
            foodBakery: "Bakery",
            foodDairy: "Dairy",
            foodDryGoods: "Dry Goods",
            foodMeat: "Meat",
            foodPrepared: "Prepared Food",
            foodProduce: "Produce",
            foodTypes: "Other Food Types",
            items: "Non-food Items",
            services: "Services",
            notes: "Public Notes",
            adminContactName: "Admin Contact",
            adminContactPhone: "Admin Phone",
            adminContactEmail: "Admin Email",
            donationContactName: "Donation Contact",
            donationContactPhone: "Donation Phone",
            donationContactEmail: "Donation Email",
            donationPickup: "Donation Pickup",
            donationAcceptFrozen: "Accepts Frozen",
            donationAcceptRefrigerated: "Accepts Refrigerated",
            donationAcceptPerishable: "Accepts Perishable",
            donationSchedule: "Donation Schedule",
            donationDeliveryInstructions: "Donation Delivery Instructions",
            donationNotes: "Donation Notes",
            verificationStatusId: "Verification Status",
          },
        })
      )
      .pipe(res);
  } catch (err) {
    res.status(500);
  }
};

const post: RequestHandler<
  never,
  { id: number },
  InsertStakeholderParams,
  never
> = async (req, res) => {
  try {
    const resp = await stakeholderService.insert(req.body);
    res.status(201).json(resp);
  } catch (err) {
    console.error(err);
    res.status(500);
  }
};

const put: RequestHandler<
  { id: string },
  never,
  InsertStakeholderParams,
  never
> = async (req, res) => {
  try {
    const stakeholderId = Number(req.params.id);
    const userId = getAuthenticatedUserId(req);
    if (!userId) {
      res.sendStatus(401);
      return;
    }
    await assertHasStakeholderAccess(req.user, stakeholderId);
    await stakeholderService.update({
      ...req.body,
      id: stakeholderId,
    });
    res.sendStatus(200);
  } catch (err: any) {
    if (err.statusCode) {
      res.sendStatus(err.statusCode);
    } else {
      console.error(err);
      res.sendStatus(500);
    }
  }
};

const remove: RequestHandler<
  { id: string },
  { id: number },
  never,
  never
> = async (req, res) => {
  try {
    await stakeholderService.remove(req.params.id);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.sendStatus(500);
  }
};

const requestAssignment: RequestHandler<
  never,
  { error: string },
  RequestAssignmentParams,
  never
> = async (req, res) => {
  try {
    const loginId = getAuthenticatedUserId(req);
    if (!loginId) {
      res.sendStatus(401);
      return;
    }
    const count = await stakeholderService.requestAssignment({
      ...req.body,
      loginId,
    });
    if (count === 0) {
      res.status(404).send({ error: "No stakeholders found" });
      return;
    }
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500);
  }
};

const assign: RequestHandler<never, number, AssignParams, never> = async (
  req,
  res
) => {
  try {
    await stakeholderService.assign(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500);
  }
};

const needsVerification: RequestHandler<
  { id: string },
  number,
  NeedsVerificationParams,
  never
> = async (req, res) => {
  try {
    await stakeholderService.needsVerification(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500);
  }
};

const claim: RequestHandler<
  { id: string },
  number,
  ClaimParams,
  never
> = async (req, res) => {
  try {
    await stakeholderService.claim(req.body);
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500);
  }
};
const checkAvailableAssignmentsAdmin: RequestHandler<
  never,
  boolean | { error: string },
  never,
  { tenantId: string }
> = async (req, res) => {
  try {
    const tenantId = Number(req.query.tenantId);

    if (!tenantId) {
      res
        .status(400)
        .json({ error: "Bad request: tenantId parameter is required" });
      return;
    }
    const available =
      await stakeholderService.checkAvailableAssignmentsAdmin(tenantId);
    res.json(available);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export default {
  search,
  getById,
  csv,
  post,
  put,
  remove,
  needsVerification,
  assign,
  claim,
  requestAssignment,
  checkAvailableAssignmentsAdmin,
};
