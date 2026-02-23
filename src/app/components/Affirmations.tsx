import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Trash2, Plus, Sparkles, Shuffle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Label } from "./ui/label";

interface Affirmation {
  id: string;
  text: string;
  category: string;
  createdAt: string;
}

const DEFAULT_AFFIRMATIONS = [
  { text: "I am capable of achieving my goals", category: "Success" },
  { text: "I am worthy of love and respect", category: "Self-Love" },
  { text: "I choose to be happy and grateful today", category: "Happiness" },
  { text: "I am growing and learning every day", category: "Growth" },
  { text: "I trust in my abilities and strengths", category: "Confidence" },
];

export function Affirmations() {
  const [affirmations, setAffirmations] = useState<Affirmation[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedAffirmation, setSelectedAffirmation] =
    useState<Affirmation | null>(null);
  const [newAffirmation, setNewAffirmation] = useState({
    text: "",
    category: "Personal",
  });

  useEffect(() => {
    const savedAffirmations = localStorage.getItem("affirmations");
    if (savedAffirmations) {
      const parsed = JSON.parse(savedAffirmations);
      setAffirmations(parsed);
      if (parsed.length > 0) {
        const randomIndex = Math.floor(Math.random() * parsed.length);
        setSelectedAffirmation(parsed[randomIndex]);
      }
    } else {
      // Initialize with default affirmations
      const initial = DEFAULT_AFFIRMATIONS.map((aff, index) => ({
        id: `default-${index}`,
        text: aff.text,
        category: aff.category,
        createdAt: new Date().toISOString(),
      }));
      setAffirmations(initial);
      localStorage.setItem("affirmations", JSON.stringify(initial));
      setSelectedAffirmation(initial[0]);
    }
  }, []);

  const saveAffirmations = (updatedAffirmations: Affirmation[]) => {
    setAffirmations(updatedAffirmations);
    localStorage.setItem("affirmations", JSON.stringify(updatedAffirmations));
  };

  const addAffirmation = () => {
    if (!newAffirmation.text.trim()) return;

    const affirmation: Affirmation = {
      id: Date.now().toString(),
      text: newAffirmation.text,
      category: newAffirmation.category,
      createdAt: new Date().toISOString(),
    };

    saveAffirmations([...affirmations, affirmation]);
    setNewAffirmation({ text: "", category: "Personal" });
    setIsAddDialogOpen(false);
  };

  const deleteAffirmation = (id: string) => {
    const updated = affirmations.filter((aff) => aff.id !== id);
    saveAffirmations(updated);
    
    // If deleted affirmation was selected, pick a new one
    if (selectedAffirmation?.id === id && updated.length > 0) {
      const randomIndex = Math.floor(Math.random() * updated.length);
      setSelectedAffirmation(updated[randomIndex]);
    } else if (updated.length === 0) {
      setSelectedAffirmation(null);
    }
  };

  const shuffleAffirmation = () => {
    if (affirmations.length === 0) return;
    
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * affirmations.length);
    } while (
      affirmations.length > 1 &&
      affirmations[randomIndex].id === selectedAffirmation?.id
    );
    
    setSelectedAffirmation(affirmations[randomIndex]);
  };

  const categories = Array.from(
    new Set(affirmations.map((aff) => aff.category))
  );

  return (
    <div className="max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Affirmations
          </h2>
          <p className="text-gray-600">{affirmations.length} affirmations</p>
        </div>
        <Button
          onClick={() => setIsAddDialogOpen(true)}
          className="bg-gradient-to-r from-purple-500 to-blue-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Affirmation
        </Button>
      </div>

      {/* Featured Affirmation */}
      {selectedAffirmation && (
        <Card className="mb-8 bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 text-white border-0 shadow-xl">
          <CardContent className="pt-8 pb-8">
            <div className="text-center space-y-6">
              <Sparkles className="w-12 h-12 mx-auto" />
              <div>
                <p className="text-2xl font-semibold italic leading-relaxed">
                  "{selectedAffirmation.text}"
                </p>
                <p className="text-sm mt-4 opacity-90">
                  {selectedAffirmation.category}
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={shuffleAffirmation}
                className="mt-4"
                disabled={affirmations.length <= 1}
              >
                <Shuffle className="w-4 h-4 mr-2" />
                Show Another
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Affirmations by Category */}
      {categories.map((category) => {
        const categoryAffirmations = affirmations.filter(
          (aff) => aff.category === category
        );

        return (
          <div key={category} className="mb-8">
            <h3 className="text-lg font-semibold mb-4 text-gray-700 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoryAffirmations.map((affirmation) => (
                <Card
                  key={affirmation.id}
                  className={`hover:shadow-md transition-all cursor-pointer ${
                    selectedAffirmation?.id === affirmation.id
                      ? "ring-2 ring-purple-500"
                      : ""
                  }`}
                  onClick={() => setSelectedAffirmation(affirmation)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <p className="text-gray-900 italic">
                          "{affirmation.text}"
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteAffirmation(affirmation.id);
                        }}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      })}

      {affirmations.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Sparkles className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500">
              No affirmations yet. Add your first affirmation to get started!
            </p>
          </CardContent>
        </Card>
      )}

      {/* Add Affirmation Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Affirmation</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="text">Affirmation</Label>
              <Textarea
                id="text"
                value={newAffirmation.text}
                onChange={(e) =>
                  setNewAffirmation({ ...newAffirmation, text: e.target.value })
                }
                placeholder="I am..."
                className="mt-1 min-h-24"
              />
              <p className="text-xs text-gray-500 mt-1">
                Write your affirmation in present tense and positive language
              </p>
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {["Personal", "Success", "Health", "Confidence", "Happiness", "Growth", "Self-Love"].map(
                  (cat) => (
                    <Button
                      key={cat}
                      type="button"
                      variant={
                        newAffirmation.category === cat ? "default" : "outline"
                      }
                      onClick={() =>
                        setNewAffirmation({ ...newAffirmation, category: cat })
                      }
                      size="sm"
                    >
                      {cat}
                    </Button>
                  )
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={addAffirmation}>Add Affirmation</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
