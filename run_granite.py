from transformers import AutoModelForCausalLM, AutoTokenizer

device = "cpu"  # Use "cuda" if you have a GPU and the model supports it
model_path = "ibm-granite/granite-3.3-2b-base"

# Load tokenizer and model
tokenizer = AutoTokenizer.from_pretrained(model_path)
model = AutoModelForCausalLM.from_pretrained(model_path)
model.eval()

# Input text
input_text = "Where is the Thomas J. Watson Research Center located?"

# Tokenize input and move to device
input_tokens = tokenizer(input_text, return_tensors="pt").to(device)

# Generate output tokens
output_tokens = model.generate(**input_tokens, max_length=128)

# Decode output tokens into text
output_text = tokenizer.decode(output_tokens[0], skip_special_tokens=True)

# Print output
print(output_text)