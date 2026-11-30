import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../auth/supabase";
import { MEAL_COLUMNS } from "../pages/recipe_card/RecipeCard";
import type { Meal } from "../pages/recipe_card/RecipeCard";

export function useMeals() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [status, setStatus] = useState("Loading recipes...");

  useEffect(() => {
    let active = true;

    async function loadMeals() {
      try {
        const { data, error } = await supabase
          .from("meals")
          .select(MEAL_COLUMNS)
          .order("name", { ascending: true })
          .limit(1000);

        if (error) throw new Error(error.message);
        if (!active) return;
        setMeals(data ?? []);
        setStatus("");
      } catch (error) {
        console.error("Unable to load recipes:", error);
        if (active) setStatus("Could not load recipes. Please reload the page to retry.");
      }
    }

    void loadMeals();
    return () => {
      active = false;
    };
  }, []);

  return { meals, status };
}

export function useSavedRecipes(user: User | null) {
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set());
  const [busyId, setBusyId] = useState<number | null>(null);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSaved() {
      if (!user) {
        setSavedIds(new Set());
        return;
      }
      const { data, error } = await supabase
        .from("saved_recipes")
        .select("meal_id")
        .eq("user_id", user.id);

      if (error) {
        console.error("Unable to load saved recipes:", error);
        return;
      }
      if (active) setSavedIds(new Set((data ?? []).map((row) => row.meal_id as number)));
    }

    void loadSaved();
    return () => {
      active = false;
    };
  }, [user]);

  async function toggleSave(meal: Meal) {
    if (!user) return;
    setSaveError("");
    setBusyId(meal.id);

    try {
      const isSaved = savedIds.has(meal.id);
      const { error } = isSaved
        ? await supabase
            .from("saved_recipes")
            .delete()
            .eq("user_id", user.id)
            .eq("meal_id", meal.id)
        : await supabase
            .from("saved_recipes")
            .insert({ user_id: user.id, meal_id: meal.id });

      if (error) throw new Error(error.message);

      setSavedIds((current) => {
        const next = new Set(current);
        if (isSaved) next.delete(meal.id);
        else next.add(meal.id);
        return next;
      });
    } catch (error) {
      console.error("Save toggle failed:", error);
      setSaveError("Could not update your saved recipes. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return { savedIds, busyId, saveError, toggleSave };
}
